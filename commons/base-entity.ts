export class BaseEntity {
  uuid: string;
  last_saved_by_integration: boolean;
  created: Date | null;
  created_by: string | null;
  updated: Date | null;
  updated_by: string | null;
  database_id: number | null;
  deleted: boolean;
}
