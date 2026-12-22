/**
 * Address of the "report a problem" form, with QUESTION_ID where the question's id goes.
 * While this is empty, the report links stay hidden.
 */
export const REPORT_FORM = ''

export function reportUrl(questionId: string, form: string = REPORT_FORM): string | null {
  return form ? form.replace('QUESTION_ID', encodeURIComponent(questionId)) : null
}
