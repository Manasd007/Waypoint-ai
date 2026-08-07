"use client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { getDisplayName } from "@/lib/utils";
import { useMutation } from "convex/react";
import { useQuery } from "convex-helpers/react/cache/hooks";
import { useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import UserAvatar from "@/components/common/UserAvatar";
import { CheckCircle2 } from "lucide-react";

const AccessRecords = ({ planId }: { planId: string }) => {
  const records = useQuery(api.access.getPlanAccessRecords, {
    planId: planId as Id<"plan">,
  });
  const revokeAccess = useMutation(api.access.revokeAccess);
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const revokeEmailInvite = async (id: Id<"access">, email: string) => {
    startTransition(async () => {
      await revokeAccess({ id });
    });
    toast({
      variant: "default",
      description: `Access of this plan from ${email} has been revoked.`,
    });
  };

  if (!records || records.length === 0) return null;
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-sm font-semibold">People with access</h3>
        <Badge variant="success">{records.length}</Badge>
      </div>
      <div className="flex max-w-lg flex-col gap-2">
        {records.map((record) => {
          const name = getDisplayName(
            record.firstName,
            record.lastName,
            record.email
          );
          return (
            <div
              key={record._id}
              className="flex items-center gap-3 rounded-lg border border-border p-3"
            >
              <UserAvatar name={name} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{name}</p>
                <span className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" /> Has access
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => revokeEmailInvite(record._id, record.email)}
                disabled={isPending}
              >
                Revoke
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AccessRecords;
