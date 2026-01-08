import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import ProjectForm from '@/components/projects/ProjectForm'
import type { ProjectFormData } from '@/types/index'
import { createProject } from '@/api/ProjectAPI'


const CreateProjectView = () => {


    const navigate = useNavigate()
    const initialValues: ProjectFormData = {
        projectName: "",
        clientName: "",
        description: ""
    }

    const { register, handleSubmit, formState: { errors } } = useForm({defaultValues:  initialValues })

    //Usando ReactQuery - No es necesario pasarle el argumento a createProject
    const {mutate} = useMutation({
        mutationFn: createProject, //Consumo de la API
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            navigate('/')
        }
    })

    // Usando ReactQuery (le da mayor orden a las consultas)
    const handleForm = (formData: ProjectFormData) => mutate(formData) //Al usar mutation.mutate deja de ser necesario el await de función asíncrona  }

    return (
        <>
            <div className='max-w-3xl mx-auto'>
                <h1 className="text-5xl font-black">Crear Proyecto</h1>
                <p className="text-2xl font-light text-gray-500 mt-5">Llena el siguiente formulario para crear un proyecto</p>
                <nav className='my-5'>
                    <Link
                        className='bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors'
                        to='/projects/create'
                    >
                        Nuevo Projecto
                    </Link>
                </nav>
                <form
                    className='mt-10 bg-white shadow-lg p-10 rounded-lg'
                    onSubmit={handleSubmit(handleForm)}
                    noValidate //Desactiva la validación de HTML 5, dejando que se valide por nuestra cuenta
                >
                    <ProjectForm
                        register={register}
                        errors={errors}
                    />
                    <input
                        type='submit'
                        value='Crear Projecto'
                        className='bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white uppercase font-bold cursor-pointer transition-colors'
                    />

                </form>
            </div>
        </>
    )
}

export default CreateProjectView