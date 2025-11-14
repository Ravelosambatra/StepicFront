import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod'
import { Edit, Film, Info, Link, Save, XCircle } from "lucide-react" ;
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea'; 

const showreelSchema = z.object(
    {
        title : z.string().min(5, "Le titre est trop court."),
        description : z.string().min(5, "La description est trop court."),
        link : z.string({
            required_error : "Le lien est obligatoire.",
        }).url("Ceci n'est pas une URL valide. Assurez-vous d'inclure http:// ou https://.")
    }
)

const ModifierShowreelModal = ({ value, onUpdate }) => {

    const {
        register, 
        reset,
        handleSubmit,
        formState : {errors},
    } = useForm({
        resolver : zodResolver(showreelSchema),
        defaultValues : value
    })

    const [open, setOpen] = useState(false)

    useEffect(() => {
        reset(value)
    }, [value, reset])

    const submit = (data) => {
        const dataWithId = {...data, id: value.id}
        onUpdate(dataWithId)

        setOpen(false)
    }

  return (
    <div>
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full hover:from-blue-700 hover:to-indigo-700 transition shadow-md flex-shrink-0 w-[200px]">
                    <Edit size={18} /> Remplacer la vidéo
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] [&>button]:bg-red-500 [&>button]:w-8 [&>button]:h-8 [&>button]:flex [&>button]:justify-center [&>button]:items-center [&>button]:rounded-full [&>button]:text-white [&>button]:hover:bg-red-600 [&>button]:hover:cursor-pointer py-10 px-10">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-blue-700">
                        Nouveau Showreel
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(submit)}>

                    {/* titre du showreel */}
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="title" className="font-medium text-gray-700 flex items-center gap-2">
                            <Film className="h-4 w-4" /> Nom du Showreel
                        </label>
                        <Input
                            id="title"
                            type="text"
                            {...register("title")}
                            placeholder="Entrez le titre de la nouvelle vidéo"
                            className="col-span-3 text-gray-800 border-gray-400 rounded-lg h-10" />
                         {errors.title && <p className='text-red-500 text-[12px]'>{errors.title.message}</p>}   
                    </div>

                    {/* sa description */}
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="description" className="font-medium text-gray-700 flex items-center gap-2">
                            <Info className="h-4 w-4" /> Description : 
                        </label>
                        <Textarea
                            id="description"
                            rows={3}
                            type="text"
                            {...register("description")}
                            placeholder="Entrez le titre de la nouvelle vidéo"
                            className="col-span-3 text-gray-800 border-gray-400" />
                         {errors.description && <p className='text-red-500 text-[12px]'>{errors.description.message}</p>}   
                    </div>

                    {/* et son lien */}
                    <div className='flex flex-col space-y-2'>
                        <label htmlFor="link" className="font-medium text-gray-700 flex items-center gap-2">
                        <Link className="h-4 w-4" /> URL (YouTube, Vimeo, etc.)
                        </label>
                        <Input
                            id="link"
                            type="url"
                            placeholder="https://www.youtube.com/watch?v=..."
                            {...register("link")}
                            className="col-span-3 text-gray-800 border-gray-400 rounded-lg h-10" />
                        {errors.link && <p className='text-red-500 text-[12px]'>{errors.link.message}</p>}    
                    </div>
                    <DialogFooter className="mt-7 flex gap-4">
                        <Button
                            type="button"
                            onClick={() => setOpen(false)}
                            variant="secondary"
                            className="flex items-center gap-2 bg-gray-300 text-gray-700 rounded-full hover:bg-gray-400">
                            <XCircle size={18} /> Annuler
                        </Button>
                        <Button
                        type="submit"
                        className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full hover:from-green-600 hover:to-emerald-700 transition w-[50%]">
                            <Save size={18} /> <span>Sauvegarder l'URL</span> {/* Ajout du span ici */}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    </div>
  )
}

export default ModifierShowreelModal