import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types for better TypeScript support
export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  vibe?: string;
  created_at?: string;
}

export interface ServiceInquiry {
  id?: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  budget?: string;
  timeline?: string;
  project_type?: string;
  message: string;
  created_at?: string;
}

export interface ChatbotLead {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  service?: string;
  session_id: string;
  conversation_depth: number;
  created_at?: string;
}

// Helper functions for database operations
export const submitContactForm = async (data: ContactSubmission) => {
  const { error } = await supabase
    .from('contact_submissions')
    .insert([data]);
  
  if (error) {
    console.error('Contact form submission error:', error);
    throw error;
  }
  
  return { success: true };
};

export const submitServiceInquiry = async (data: ServiceInquiry) => {
  const { error } = await supabase
    .from('service_inquiries')
    .insert([data]);
  
  if (error) {
    console.error('Service inquiry submission error:', error);
    throw error;
  }
  
  return { success: true };
};

export const submitChatbotLead = async (data: ChatbotLead) => {
  const { error } = await supabase
    .from('chatbot_leads')
    .insert([data]);
  
  if (error) {
    console.error('Chatbot lead submission error:', error);
    throw error;
  }
  
  return { success: true };
};