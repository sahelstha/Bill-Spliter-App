import { Card } from "@/components/ui/card";
import { useGroupBalances, useSimplifiedDebts } from "@/hooks/useBalance";
import { ListChecks, Scale } from "lucide-react";

const Avatar = ({
  name,
  color = "bg-blue-500",
}: {
  name: string;
  color?: string;
}) => (
  <div
    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${color}`}
  >
    {name.charAt(0).toUpperCase()}
  </div>
);

const BalancesTab = ({ groupId }: { groupId: string }) => {
  const {
    data: balances,
    isLoading: balancesLoading,
    isError: balancesError,
  } = useGroupBalances(groupId);

  const { data: suggestions, isLoading: suggestionsLoading } =
    useSimplifiedDebts(groupId);

  if (balancesLoading)
    return <p className="text-slate-500">Loading balances...</p>;
  if (balancesError)
    return <p className="text-red-500">Failed to load balances.</p>;

  return (
    <div>
      <div className="space-y-6">
        {/* Suggested Settlements */}
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
            <ListChecks className="h-4 w-4 text-gray-400" />
            Suggested settlements
          </div>

          {suggestionsLoading && (
            <p className="text-slate-500 text-sm">Loading suggestions...</p>
          )}

          {suggestions && suggestions.length === 0 && (
            <p className="text-slate-500 text-sm"> Everyone's settled up</p>
          )}
          {suggestions && suggestions.length > 0 && (
            <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              {suggestions.map((s, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-4 ${
                    i !== suggestions.length - 1
                      ? "border-b border-gray-100"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={s.from_name} color="bg-green-500" />
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">{s.from_name}</span>
                      <span className="mx-1.5 text-gray-400">pays</span>
                      <span className="font-semibold">{s.to_name}</span>
                    </p>
                  </div>
                  <p className="text-lg font-bold text-gray-900">
                    ${Number(s.amount).toFixed(2)}
                  </p>
                </div>
              ))}
            </Card>
          )}
        </div>

        {/* Member Balances */}
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Scale className="h-4 w-4 text-gray-400" />
            Member balances
          </div>
          <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            {balances?.map((m, i) => (
              <div
                key={m.user_id}
                className={`flex items-center justify-between p-4 ${
                  i !== balances.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    name={`${m.first_name} ${m.last_name} `}
                    color={
                      Number(m.balance) >= 0 ? "bg-blue-500" : "bg-red-500"
                    }
                  />

                  <p className="text-sm font-semibold text-gray-900">
                    {m.first_name} {m.last_name}
                  </p>
                </div>
                <p
                  className={`text-lg font-bold ${
                    Number(m.balance) >= 0 ? "text-blue-600" : "text-red-500"
                  }`}
                >
                  {Number(m.balance) >= 0 ? "+" : ""}$
                  {Number(m.balance).toFixed(2)}
                </p>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BalancesTab;
