export interface Worker {
  id: string;
  name: string;
  phone: string;
  gender: string | null;
  nationality: string | null;
  visa_type: string | null;
  passport_number: string | null;
  bank_account: string | null;
  id_card_url: string | null;
  certificate_url: string | null;
  created_at: string;
}

export interface Site {
  id: string;
  name: string;
  location: string;
  daily_wage: number;
  capacity: number;
  description: string | null;
  is_active: boolean;
  created_at: string;
}

export interface WorkerSiteApplication {
  id: string;
  worker_id: string;
  site_id: string;
  status: string;
  created_at: string;
  worker?: Worker;
  site?: Site;
}

export interface Attendance {
  id: string;
  worker_id: string;
  site_id: string;
  check_in_time: string;
  check_out_time: string | null;
  confirmed_by: string | null;
  work_units: number | null;
  created_at: string;
  worker?: Worker;
  site?: Site;
}

export type WorkerInsert = Omit<Worker, 'id' | 'created_at'>;
export type SiteInsert = Omit<Site, 'id' | 'created_at'>;
export type ApplicationInsert = Omit<WorkerSiteApplication, 'id' | 'created_at' | 'worker' | 'site'>;
export type AttendanceInsert = Omit<Attendance, 'id' | 'created_at' | 'worker' | 'site'>;
