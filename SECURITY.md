# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 8.0.x   | :white_check_mark: |
| < 8.0.0 | :x:                |

## Reporting a Vulnerability

Please report security issues by sending an email to [mohammadrezaeicode@gmail.com](mailto:mohammadrezaeicode@gmail.com) .

Include a description of the issue, steps to reproduce, affected versions, and any proposed fix. We will acknowledge receipt, investigate, validate, and coordinate a patched release with you before public disclosure.

## Disclosure Process

1. We acknowledge your report and begin validation.
2. A fix is developed and tested against the report's proof of concept.
3. A private GitHub Security Advisory is created and a CVE is requested once validated.
4. A patched release is published and the advisory is disclosed, crediting the reporter.

## Credits

We credit reporters in our security advisories and release notes.

## Fixed in 8.0.1

- Regular Expression Denial of Service (ReDoS) in `extractExcelData()`, `excelToJson()`, and related read functions (CWE-1333). A malicious `xl/workbook.xml` caused catastrophic backtracking on the `<sheets>` element and sheet attribute parsing, blocking the Node.js event loop on small uploads. Replaced the vulnerable regexes with linear-time scanning.
