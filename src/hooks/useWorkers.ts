import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Worker, WorkerInsert } from "@/types/database";
import { toast } from "@/hooks/use-toast";

export function useWorkers() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWorkers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("workers")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setWorkers(data || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: "오류",
        description: "작업자 목록을 불러오는데 실패했습니다.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addWorker = async (worker: WorkerInsert) => {
    try {
      const { data, error } = await supabase
        .from("workers")
        .insert([worker])
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "성공",
        description: "작업자가 등록되었습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "작업자 등록에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  const updateWorker = async (id: string, updates: Partial<WorkerInsert>) => {
    try {
      const { data, error } = await supabase
        .from("workers")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "성공",
        description: "작업자 정보가 수정되었습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "작업자 수정에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  const deleteWorker = async (id: string) => {
    try {
      const { error } = await supabase
        .from("workers")
        .delete()
        .eq("id", id);

      if (error) throw error;
      toast({
        title: "성공",
        description: "작업자가 삭제되었습니다.",
      });
    } catch (err: any) {
      toast({
        title: "오류",
        description: "작업자 삭제에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  useEffect(() => {
    fetchWorkers();

    const channel = supabase
      .channel("workers-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "workers" },
        () => {
          fetchWorkers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    workers,
    loading,
    error,
    addWorker,
    updateWorker,
    deleteWorker,
    refetch: fetchWorkers,
  };
}
