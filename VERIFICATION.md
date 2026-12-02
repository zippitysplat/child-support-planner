# Verification status

The calculator is a planning tool; its results should not be relied on to determine payments until the outstanding verification and legal questions below are resolved.

- Paragraph 37 states a $4,333 monthly earnings threshold, quarterly pay-stub reporting and payment within seven business days of the stated reporting dates.
- Paragraph 54 states $990 monthly child support, payable in equal installments on the first and fifteenth, with conditions for each child's termination.
- Paragraphs 56 and 61 refer additional support on earnings above $4,333 to Attachment 2. Paragraph 60 states $760 monthly spousal support.
- Attachment 2 pages 23-24: extracted all 51 rows from the supplied PDF and compared all four columns (204 dollar and percentage entries) against bonus-chart.json. All matched; no transcription corrections were needed. This verifies transcription, not the legal application of the chart.
- Attachment 2 total columns do not consistently reflect the ordered $990 and $760 base amounts. Seek attorney confirmation. The experimental engine adds the supplied base amounts separately, not the chart totals.
- Interpolation between chart entries is a mathematical estimate, not an expressly specified court method. Confirm with an attorney. No amounts above $5,000 are calculated.
- The fixed base and chart may cease to apply after changes in circumstances, child support termination events, or later orders. No termination logic is implemented.
