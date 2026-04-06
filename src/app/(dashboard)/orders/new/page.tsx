import { NewOrderForm } from "@/components/orders/NewOrderForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewOrderPage() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 py-6">
      <div className="flex items-center gap-4 text-sm">
        <Link href="/orders">
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" /> Back to Orders
          </Button>
        </Link>
      </div>
      <div>
        <NewOrderForm />
      </div>
    </div>
  );
}
