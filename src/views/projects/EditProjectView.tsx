import { Navigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProjectById } from "@/api/ProjectAPI";
import EditProjectForm from "@/components/projects/EditProjectForm";

const EditProjectView = () => {
  const params = useParams(); //recoge la varible indicada en el router

  const projectId = params.projectId!; //Al colocar el signo de exclamación indicamos a TypeScript que el valor siempre va a existir

  //la consula la realizaremos con react query
  const { data, isLoading, isError} = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => getProjectById(projectId), //Cuando se tiene una función que requiere un argumento se tiene que realizar un callback
    retry: false //Intentos al servidor para la realización de las consultas
  });

  if(isLoading) return 'Cargando...'
  if(isError) return <Navigate to='/404' />
  if(data) return <EditProjectForm data={data} projectId={projectId} />

  return <div>EditProjectView</div>;
};

export default EditProjectView;
