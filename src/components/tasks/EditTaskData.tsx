import { Navigate, useLocation, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { getTaskById } from "@/api/TaskAPI"
import EditTaskModal from "./EditTaskModal"

//Es un componente intermedio que sirve para validar si se cumplen ciertos datos
export default function EditTaskData() {

  //Obtener projecto
  const params = useParams()
  const projectId = params.projectId!

  const location = useLocation() //devuelve el url en donde nos encontramos
  const queryParams = new URLSearchParams(location.search) //Devuelve un objeto: {size: x} donde x es el número de parámetros en la url.

  const taskId = queryParams.get('EditTask')! //Sólo busca obtener de todos los parámetros posible 
  // el que se indica entre comillas.

  //Se realizará la consulta
  const {data, isError}   = useQuery({
    queryKey: ['task', taskId], //esto genera un queryKey único
    queryFn: () => getTaskById({
      projectId,
      taskId
    }),
    enabled: !!taskId, //el doble !! son dos pasos 1) convierte el objeto en un string y 2) devuelve un boolean, si existe el string devuelve true, de lo contrario false es una buena forma de validar si un objeto tiene algo
    retry: false
  })

  if(isError) return <Navigate to={'/404'}/>
  if(data) return <EditTaskModal data={data} taskId={taskId}/>
  
}
