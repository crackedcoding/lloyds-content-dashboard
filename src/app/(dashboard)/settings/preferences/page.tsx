"use client";

import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function PreferencesSettingsPage() {
  const [mounted, setMounted] = useState(false);
  const { profile, updatePreferences } = useStore();
  const [isSaving, setIsSaving] = useState(false);
  
  const [prefs, setPrefs] = useState({
    emailOrderUpdates: true,
    emailNewMessages: true,
    emailMarketing: false,
  });

  useEffect(() => {
    setMounted(true);
    setPrefs(profile.preferences);
  }, [profile.preferences]);

  if (!mounted) return null;

  const handleSave = async () => {
    setIsSaving(true);
    await updatePreferences(prefs);
    setIsSaving(false);
    toast.success("Preferences Saved", {
      description: "Your notification settings have been updated."
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Preferences</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage notification and UI settings.</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-sm">Email Notifications</h3>
          <div className="space-y-3">
            <label className="flex items-start gap-3 w-fit cursor-pointer">
              <input 
                type="checkbox" 
                checked={prefs.emailOrderUpdates} 
                onChange={(e) => setPrefs({ ...prefs, emailOrderUpdates: e.target.checked })}
                className="mt-1 w-4 h-4 accent-primary" 
              />
              <div>
                <span className="text-sm font-medium block">Order Updates</span>
                <span className="text-xs text-muted-foreground block">When an order status changes or a file is delivered.</span>
              </div>
            </label>
            <label className="flex items-start gap-3 w-fit cursor-pointer">
              <input 
                type="checkbox" 
                checked={prefs.emailNewMessages} 
                onChange={(e) => setPrefs({ ...prefs, emailNewMessages: e.target.checked })}
                className="mt-1 w-4 h-4 accent-primary" 
              />
              <div>
                <span className="text-sm font-medium block">New Messages</span>
                <span className="text-xs text-muted-foreground block">When an admin or writer leaves a comment.</span>
              </div>
            </label>
            <label className="flex items-start gap-3 w-fit cursor-pointer">
              <input 
                type="checkbox" 
                checked={prefs.emailMarketing} 
                onChange={(e) => setPrefs({ ...prefs, emailMarketing: e.target.checked })}
                className="mt-1 w-4 h-4 accent-primary" 
              />
              <div>
                <span className="text-sm font-medium block">Marketing & Promos</span>
                <span className="text-xs text-muted-foreground block">Updates on new features.</span>
              </div>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Preferences"}
          </Button>
        </div>
      </div>
    </div>
  );
}
