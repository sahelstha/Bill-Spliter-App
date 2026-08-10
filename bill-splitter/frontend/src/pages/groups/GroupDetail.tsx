import MenuBar from "@/components/shared/MenuBar";
import { ArrowLeft, LogOut, Scale, Trash2 } from "lucide-react";
import GroupHero from "./GroupHero";

import { Card, CardContent } from "@/components/ui/card";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import MembersTab from "./tabs/MembersTab";
import ExpensesTab from "./tabs/ExpensesTab";
import BalancesTab from "./tabs/BalancesTab";
import PaymentsTab from "./tabs/PaymentsTab";
import AddExpenseDialog from "@/components/shared/AddExpenseDialog";
import { useProfile } from "@/hooks/useAuth";
import {
  useDeleteGroup,
  useGroup,
  useGroupMembers,
  useGroups,
  useLeaveGroup,
} from "@/hooks/useGroups";
import { getErrorMessage } from "@/components/shared/handleErrorMessage";
import ConfirmationDialog from "@/components/shared/ConfirmationDialog";
import ActivityTab from "./tabs/ActivityTab";
import { useGroupBalances } from "@/hooks/useBalance";
import EditGroupDialog from "@/components/shared/EditGroupDialog";
import { toast } from "sonner";

const TABS = [
  { id: "Members", label: "Members" },
  { id: "expenses", label: "Expenses" },
  { id: "balances", label: "Balances" },
  { id: "payments", label: "Payments" },
  { id: "activity", label: "Activity" },
];

const GroupDetail = () => {
  const [activeTab, setActiveTab] = useState("Members");
  const { groupId } = useParams({ from: "/groups/$groupId" });
  const [open, setOpen] = useState(false);

  const { data: currentUser } = useProfile();
  const { data: memebers } = useGroupMembers(groupId);

  const leaveGroup = useLeaveGroup(groupId);
  const deleteGroup = useDeleteGroup();

  const { data: groupData } = useGroup(groupId);

  const isAdmin =
    memebers?.find((m) => m.user_id === currentUser?.id)?.role === "admin";

  const { data: CurrUsergroups } = useGroups();

  const isMember = CurrUsergroups?.some((g) => String(g.id) === groupId);

  const { data: balances } = useGroupBalances(groupId);
  const myBalance = balances?.filter((b) => b.user_id === currentUser?.id)[0]
    .balance;

  const handleLeave = () => {
    leaveGroup.mutate(undefined, {
      onSuccess: () => {
        toast.success("You have left the group successfully.");
        setOpen(false);
      },
      onError: (error) => {
        setOpen(false);
        toast.error(getErrorMessage(error, "Failed to leave group."));
      },
    });
  };

  const handleDelete = () => {
    deleteGroup.mutate(groupId, {
      onSuccess: () => {
        toast.success("Group deleted successfully.");
        setOpen(false);
      },
      onError: () => {
        setOpen(false);
      },
    });
  };

  return (
    <SidebarProvider>
      <MenuBar />

      <SidebarInset>
        <header className="flex items-center gap-3 border-b px-4 py-3 md:hidden">
          <SidebarTrigger />
          <p className="font-medium">Group</p>
        </header>

        {!isMember ? (
          <div className="flex-1 px-4">
            <p className="text-red-500 mt-6 sm:mt-10 text-lg sm:text-xl font-semibold">
              You are not a member of this group.
            </p>
          </div>
        ) : (
          <div className="min-h-screen bg-gray-50/80 w-full">
            <div className="mx-auto max-w-4xl px-4 pt-6 pb-2 sm:px-6 lg:px-8">
              <div className="mb-4 flex items-center gap-2 text-gray-500 hover:text-gray-800 cursor-pointer w-fit">
                <ArrowLeft className="h-4 w-4" />
                <Link to="/groups" className="flex items-center gap-2">
                  <span className="text-sm font-medium">All groups</span>
                </Link>
              </div>

              <GroupHero groupId={groupId} />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between mt-8 sm:mt-10">
                <div></div>
                <div className="flex flex-wrap items-center gap-3">
                  {!isAdmin && (
                    <ConfirmationDialog
                      icon={LogOut}
                      triggerLabel="Leave"
                      title="Do you really want to Leave this group?"
                      description="You must be fully settled up before leaving. This cannot be undone."
                      confirmLabel="Leave group"
                      onSubmit={handleLeave}
                      open={open}
                      setOpen={setOpen}
                    />
                  )}

                  {isAdmin && (
                    <ConfirmationDialog
                      icon={Trash2}
                      triggerLabel="Delete group"
                      title="Do you really want to Delete this group?"
                      description="This deletes all expenses, settlements, and activity for everyone in this group. This cannot be undone."
                      confirmLabel="Delete group"
                      onSubmit={handleDelete}
                      open={open}
                      setOpen={setOpen}
                    />
                  )}

                  {isAdmin && groupData && (
                    <EditGroupDialog group={groupData} />
                  )}

                  <AddExpenseDialog groupId={groupId} />

                  {/* {actionError && (
                    <p className="text-red-500 text-sm w-full">{actionError}</p>
                  )} */}
                </div>
              </div>
            </div>

            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <Card className="mt-4 rounded-2xl border border-gray-100 shadow-sm">
                <CardContent className="flex items-center gap-4 p-4 sm:p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 shrink-0">
                    <Scale className="h-6 w-6 text-gray-400" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                      Your Balance
                    </p>
                    <p
                      className={`text-xl sm:text-2xl font-semibold ${
                        Number(myBalance) === 0
                          ? "text-gray-600"
                          : Number(myBalance) > 0
                            ? "text-blue-600"
                            : "text-red-600"
                      }`}
                    >
                      {Number(myBalance) === 0
                        ? "You are all settled up"
                        : Number(myBalance) < 0
                          ? `-$${Math.abs(Number(myBalance)).toFixed(2)}`
                          : `$${Math.abs(Number(myBalance)).toFixed(2)}`}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 ">
              <div className="mt-6 flex justify-between border-b border-gray-200 overflow-x-auto ">
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex shrink-0 items-center gap-2 whitespace-nowrap px-3 sm:px-4 py-3 text-sm font-medium cursor-pointer transition-colors ${
                        isActive
                          ? "border-b-2 border-blue-600 text-blue-600"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Bar */}
            <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
              {activeTab === "Members" && <MembersTab groupId={groupId} />}

              {activeTab === "expenses" && <ExpensesTab groupId={groupId} />}

              {activeTab === "balances" && <BalancesTab groupId={groupId} />}

              {activeTab === "payments" && <PaymentsTab groupId={groupId} />}

              {activeTab === "activity" && <ActivityTab groupId={groupId} />}
            </div>
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
  );
};

export default GroupDetail;
