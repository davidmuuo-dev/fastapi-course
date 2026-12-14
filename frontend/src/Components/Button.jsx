import { Button } from "@/components/ui/button.jsx";
export default function MainButton({ onClick, type,children, className = "" }) {
    return (
        <Button onClick={onClick} type={type} className={`rounded-lg ${className}`}>
            {children}{" "}
        </Button>
    );
}
