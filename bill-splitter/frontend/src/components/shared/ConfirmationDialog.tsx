import type { LucideIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface ConfirmActionDialogProps {
  icon: LucideIcon;
  triggerLabel: string;
  title: string;
  description: string;
  confirmLabel: string;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onSubmit: () => void;
}

const ConfirmationDialog = ({
  icon: Icon,
  triggerLabel,
  title,
  description,
  confirmLabel,
  onSubmit,
  open,
  setOpen,
}: ConfirmActionDialogProps) => {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            variant="outline"
            className="text-red-600  hover:bg-red-50 hover:text-red-700 rounded-md md:px-4 md:py-5 md:text-xs px-3 text-xs min-[300px]:py-3"
          >
            <Icon size={15} className="h4 w-4" />
            {triggerLabel}
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button className="bg-red-500 hover:bg-red-600" onClick={onSubmit}>
            {confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmationDialog;
