import { useNavigate } from "react-router-dom";
import { ProjectCreationFlow } from "@/features/dashboard/components/projects/ProjectCreationFlow"

export function CreateProjectPage() {
  const navigate = useNavigate();
  
  const handleCancel = () => {
    navigate("/app/dashboard");
  };
  
  return <ProjectCreationFlow onCancel={handleCancel} />
}