Browser test fixtures from flyfish-dev/file-viewer (Apache-2.0), upstream
commit c27de0040ee77ccb915d6b97e2ec418026114484,
apps/viewer-demo/public/example/.

Renamed for tests:
- word-cover.docx -> sample.docx
- excel.xlsx -> sample.xlsx
- ppt.pptx -> sample.pptx
- test.doc -> sample.doc
- packages/renderers/spreadsheet/test/fixtures/github-178-embedded-image.xls
  -> sample.xls (genuine binary OLE workbook; the demo excel.xls contains ZIP data)
- office-demo.ppt -> sample.ppt
- pdf.pdf -> sample.pdf
- ofd-resource-paths.ofd -> sample.ofd
- sample.eml retains its name.
- process.drawio, flow.excalidraw and mindmap.xmind retain their names.
- sample.dwg and drawing.dxf retain their names.

These are test-only files and are not packaged in the APK. See LICENSE.txt.
