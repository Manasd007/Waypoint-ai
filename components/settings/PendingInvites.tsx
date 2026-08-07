"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { useQuery } from "convex-helpers/react/cache/hooks";
import { ConvexError } from "convex/values";
import { getDisplayName } from "@/lib/utils";
import { useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import UserAvatar from "@/components/common/UserAvatar";
import { Clock } from "lucide-react";

const PendingInvites = ({ planId }: { planId: string }) => {
  const invites = useQuery(api.invite.getInvites, { planId });
  const revokeInvite = useMutation(api.invite.revokeInvite);
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  if (!invites || invites.length == 0) return null;

  const revokeEmailInvite = async (id: Id<"invites">, email: string) => {
    try {
      startTransition(async () => {
        await revokeInvite({ inviteId: id });
      });
      toast({
        variant: "default",
        description: `Invite to ${email} has been revoked.`,
      });
    } catch (error) {
      if (error instanceof ConvexError) {
        toast({
          title: "Error",
          description: (error.data as { message: string }).message,
        });
      }
    }
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-sm font-semibold">Pending invites</h3>
        <Badge variant="warning">{invites.length}</Badge>
      </div>
      <div className="flex max-w-lg flex-col gap-2">
        {invites.map((invite) => {
          const name = getDisplayName(
            invite.firstName,
            invite?.lastName,
            invite?.email
          );
          return (
            <div
              key={invite._id}
              className="flex items-center gap-3 rounded-lg border border-border p-3"
            >
              <UserAvatar name={name} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{name}</p>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" /> Awaiting response
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => revokeEmailInvite(invite._id, invite.email)}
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

export default PendingInvites;
