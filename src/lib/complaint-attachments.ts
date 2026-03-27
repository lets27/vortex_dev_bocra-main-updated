export const MAX_COMPLAINT_FILE_SIZE_BYTES = 2 * 1024 * 1024;

export const ALLOWED_COMPLAINT_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const COMPLAINT_FILE_ACCEPT = ".pdf,.doc,.docx";
