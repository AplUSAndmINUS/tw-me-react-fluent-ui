// React.js model TS for Contact Me
export interface ContactMeForm {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'pending' | 'read' | 'responded';
  metadata: {
    userAgent?: string;
    ipAddress?: string;
    referrer?: string;
  };
  dateSubmitted: Date;
  dateRead?: Date;
  dateResponded?: Date;
}

export interface ContactMeResponse {
  id: string;
  contactId: string;
  responseMessage: string;
  dateResponded: Date;
  respondedBy: string;
}

export interface ContactMeSettings {
  autoReply: boolean;
  autoReplyMessage: string;
  notifyEmail: string;
  maxMessageLength: number;
  enableCaptcha: boolean;
}