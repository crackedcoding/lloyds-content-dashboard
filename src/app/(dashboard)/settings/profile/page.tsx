"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function ProfileSettingsPage() {
  const [mounted, setMounted] = useState(false);
  const { profile, updateProfile } = useStore();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", email: "", company: "" });

  useEffect(() => {
    setMounted(true);
    setFormData({
      fullName: profile.fullName,
      email: profile.email,
      company: profile.company,
    });
  }, [profile]);

  if (!mounted) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateProfile(formData);
      toast.success("Profile Updated", {
        description: "Your personal information has been saved."
      });
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">My Profile</h2>
        <p className="text-sm text-muted-foreground mt-1">Update your personal information and photo.</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2 max-w-sm">
          <Label htmlFor="fullName">Full Name</Label>
          <Input 
            id="fullName" 
            value={formData.fullName} 
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} 
          />
        </div>
        <div className="space-y-2 max-w-sm">
          <Label htmlFor="email">Email Address</Label>
          <Input 
            id="email" 
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
          />
        </div>
        <div className="space-y-2 max-w-sm">
          <Label htmlFor="company">Company</Label>
          <Input 
            id="company" 
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })} 
          />
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 flex justify-end">
        <Button 
          className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
