import Productos from '../../productos/page'

export default async function CategoriaId({params}){
  return(
    
    <Productos y={`products/category/${params.categoriaId}`}/>
  )
}