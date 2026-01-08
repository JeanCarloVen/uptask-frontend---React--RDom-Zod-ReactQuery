import { isAxiosError } from 'axios';
import api from '@/lib/axios';
import { taskSchema, type Project, type Task, type TaskFormData  } from '../types';

type TaskAPI = {
  formData: TaskFormData
  projectId: Project['_id']
  taskId: Task['_id']
  status: Task['status']
}

//Debido al Pick solo se agrega en el createTask las propiedades formData y ProjectId
export async function createTask({formData, projectId} : Pick<TaskAPI, 'formData' | 'projectId'>){
  try {  
    const url = `/projects/${projectId}/tasks`
    console.log(projectId)
    const { data } = await api.post<string>(url, formData)
    console.log(data)
    return data
  } catch (error) {
    if(isAxiosError(error) && error.response){
      throw new Error(error.response.data.error)
    }

  }
}

//Al parecer aquí esta el pedo!
export async function getTaskById({projectId, taskId} : Pick<TaskAPI, 'projectId' | 'taskId'>){
  try {
    // console.log(projectId)
    // console.log(taskId)
    const url = `/projects/${projectId}/tasks/${taskId}`
    const { data } = await api(url)
    console.log(data)
    const response = taskSchema.safeParse(data) //Recomienda que se haga así.
    console.log(response)
    if(response.success) {
      return response.data
    }
  } catch (error) {
    if(isAxiosError(error) && error.response){
      throw new Error(error.response.data.error)
    }

  }
}

export async function updateTask({projectId, taskId, formData} : Pick<TaskAPI, 'projectId' | 'taskId' | 'formData'>){
  try {
    // console.log(projectId)
    // console.log(taskId)
    const url = `/projects/${projectId}/tasks/${taskId}`
    const { data } = await api.put<string>(url, formData)
    console.log(data)
    return data
  } catch (error) {
    if(isAxiosError(error) && error.response){
      throw new Error(error.response.data.error)
    }

  }
}

export async function deleteTask({projectId, taskId} : Pick<TaskAPI, 'projectId' | 'taskId'>){
  try {
    // console.log(projectId)
    // console.log(taskId)
    const url = `/projects/${projectId}/tasks/${taskId}`
    const { data } = await api.delete<string>(url)
    console.log(data)
    return data
  } catch (error) {
    if(isAxiosError(error) && error.response){
      throw new Error(error.response.data.error)
    }

  }
}

export async function updateStatus({projectId, taskId, status} : Pick<TaskAPI, 'projectId' | 'taskId' | 'status'>){
  try {
    const url = `/projects/${projectId}/tasks/${taskId}/status`
    //el status se manda en el body
    const { data } = await api.post<string>(url, {status})
    console.log(data)
    return data
  } catch (error) {
    if(isAxiosError(error) && error.response){
      throw new Error(error.response.data.error)
    }

  }
}