import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import type { AssessmentResult } from '@/core/types'

interface PDFMetadata {
  generatedDate: string
  prospectName?: string
  companyName?: string
  contactUrl?: string
  contactEmail?: string
}

function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .substring(0, 50)
}

function getFilename(metadata: PDFMetadata): string {
  const date = metadata.generatedDate.split('T')[0] // YYYY-MM-DD
  const company = metadata.companyName ? `_${slugifyName(metadata.companyName)}` : ''
  return `AI-Infra-Maturity-Summary_${date}${company}.pdf`
}

export async function generatePdf(
  result: AssessmentResult,
  metadata: PDFMetadata,
  pageSize: 'letter' | 'a4' = 'letter'
): Promise<Blob> {
  // Import PDFReport here to avoid circular dependencies
  const { PDFReport } = await import('@/components/PDFReport')
  const React = await import('react')
  const { createRoot } = await import('react-dom/client')

  // Create a temporary container (landscape orientation)
  const container = document.createElement('div')
  container.style.position = 'absolute'
  container.style.left = '-9999px'
  container.style.top = '-9999px'
  container.style.width = pageSize === 'a4' ? '297mm' : '11in'
  container.style.backgroundColor = 'white'
  document.body.appendChild(container)

  let root: ReturnType<typeof createRoot> | null = null

  try {
    // Render the report component
    root = createRoot(container)
    root.render(
      React.createElement(PDFReport, {
        result,
        metadata,
        pageSize
      })
    )

    // Wait for rendering
    await new Promise(resolve => setTimeout(resolve, 500))

    // Capture the rendered report as an image
    const canvas = await html2canvas(container, {
      scale: 2, // Higher quality
      backgroundColor: '#ffffff',
      logging: false,
      useCORS: true,
      allowTaint: true
    })

    // Create PDF in landscape orientation
    const pageWidth = pageSize === 'a4' ? 297 : 279.4 // mm (landscape)
    const pageHeight = pageSize === 'a4' ? 210 : 215.9 // mm (landscape)
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: pageSize === 'a4' ? 'a4' : 'letter'
    })

    // Calculate image dimensions to fit on page
    const imgWidth = pageWidth - 20 // 10mm margins on each side
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    let imgData = canvas.toDataURL('image/png')

    // For multi-page reports, we need to split the image
    const totalPages = Math.ceil(imgHeight / (pageHeight - 20)) // 10mm top + bottom margins

    for (let page = 0; page < totalPages; page++) {
      if (page > 0) {
        pdf.addPage()
      }

      // Calculate the portion of the image to display on this page
      const pageHeightInImage = (pageHeight - 20) * (canvas.height / imgHeight)
      const yOffsetInImage = page * pageHeightInImage

      // Create a temporary canvas for this page portion
      const pageCanvas = document.createElement('canvas')
      pageCanvas.width = canvas.width
      pageCanvas.height = Math.min(pageHeightInImage, canvas.height - yOffsetInImage)

      const ctx = pageCanvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(
          canvas,
          0,
          yOffsetInImage,
          canvas.width,
          pageCanvas.height,
          0,
          0,
          canvas.width,
          pageCanvas.height
        )
        imgData = pageCanvas.toDataURL('image/png')
        pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, (pageCanvas.height * imgWidth) / canvas.width)
      }
    }

    // Get PDF as Blob
    const pdfBlob = pdf.output('blob')

    // Clean up
    if (root) root.unmount()
    document.body.removeChild(container)

    return pdfBlob
  } catch (error) {
    // Clean up on error
    if (root) root.unmount()
    if (container.parentElement) {
      document.body.removeChild(container)
    }
    throw new Error(`Failed to generate PDF: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export async function downloadPdf(
  result: AssessmentResult,
  metadata: PDFMetadata,
  pageSize: 'letter' | 'a4' = 'letter'
): Promise<void> {
  try {
    const pdfBlob = await generatePdf(result, metadata, pageSize)
    const url = URL.createObjectURL(pdfBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = getFilename(metadata)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Failed to download PDF:', error)
    throw error
  }
}
