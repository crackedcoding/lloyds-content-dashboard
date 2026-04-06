"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { toast } from "sonner";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  contentType: z.string().min(1, "Please select a content type"),
  wordCount: z.number().min(100, "Minimum 100 words"),
  deadline: z.string().min(1, "Please select a deadline"),
  notes: z.string().optional(),
});

export function NewOrderForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addOrder } = useStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      contentType: "",
      wordCount: 500,
      deadline: "",
      notes: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    
    try {
      const newOrder = await addOrder({
        title: values.title,
        contentType: values.contentType,
        wordCount: values.wordCount,
        deadline: values.deadline,
        notes: values.notes,
        keywords: [],
        assignees: [], 
      });
      
      toast.success("Order Created", {
        description: `Order ${newOrder.id} has been submitted successfully.`
      });
      
      router.push(`/orders/${newOrder.id}`); 
    } catch (e) {
      toast.error("Error creating order");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-sm border-gray-100">
      <CardHeader>
        <CardTitle className="text-xl">Submit New Content Request</CardTitle>
        <CardDescription>Fill out the details below to request new content.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Order Title <span className="text-red-500">*</span></Label>
            <Input id="title" placeholder="e.g., 5 Blog posts about AI" {...register("title")} />
            {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="contentType">Content Type <span className="text-red-500">*</span></Label>
              <select 
                id="contentType" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...register("contentType")}
              >
                <option value="">Select a type...</option>
                <option value="blog_post">Blog Post</option>
                <option value="article">Article</option>
                <option value="social">Social Media</option>
                <option value="email">Email</option>
                <option value="other">Other</option>
              </select>
              {errors.contentType && <p className="text-sm text-red-500">{errors.contentType.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="wordCount">Target Word Count <span className="text-red-500">*</span></Label>
              <Input id="wordCount" type="number" {...register("wordCount", { valueAsNumber: true })} />
              {errors.wordCount && <p className="text-sm text-red-500">{errors.wordCount.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="deadline">Deadline <span className="text-red-500">*</span></Label>
            <Input id="deadline" type="date" {...register("deadline")} />
            {errors.deadline && <p className="text-sm text-red-500">{errors.deadline.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <textarea
              id="notes"
              className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Any specific tone, formatting, or keywords required?"
              {...register("notes")}
            />
          </div>
        </CardContent>
        <CardFooter className="bg-gray-50 flex justify-end gap-3 rounded-b-xl border-t">
          <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Submit Request"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
