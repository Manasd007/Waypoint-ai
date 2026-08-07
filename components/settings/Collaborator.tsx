"use client";
import { usePathname } from "next/navigation";
import PendingInvites from "@/components/settings/PendingInvites";
import AccessRecords from "@/components/settings/AccessRecords";
import InviteForm from "@/components/settings/InviteForm";
import { Users } from "lucide-react";

const Collaborator = () => {
  const pathname = usePathname();
  const planId = pathname.split("/")[2];

  return (
    <div className="rounded-xl border border-border bg-background shadow-sm">
      <div className="flex items-start gap-3 border-b border-border p-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Collaborators</h2>
          <p className="text-sm text-muted-foreground">
            Invite people to your travel plan by email and manage who has access.
          </p>
        </div>
      </div>

      <div className="space-y-8 p-5">
        <InviteForm planId={planId} />
        <PendingInvites planId={planId} />
        <AccessRecords planId={planId} />
      </div>
    </div>
  );
};

export default Collaborator;
