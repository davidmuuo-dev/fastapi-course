import { Alert, AlertClose, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@/components/motion/alert";
export default function AlertModal({open, setOpen, alertTitle, alertDescription,variant = "default"}) {
  
    return (
       <Alert variant={variant} open={open} onOpenChange={setOpen} className="fixed bg-popover text-popover-foreground top-10 right-1 z-999 w-96">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>{alertTitle}</AlertTitle>
          <AlertDescription>{alertDescription}</AlertDescription>
        </AlertContent>
        <AlertClose />
      </Alert>)
    
}