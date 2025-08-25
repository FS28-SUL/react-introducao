import Card from "./components/Card";
import { CardCategoria, CardFlexivel, CardImage, CardTitulo } from "./components/CardFlexivel";

const App = () => {
  //parte logica


  //parte visivel
  return (
    <>
      {/* <Card 
        imagem="https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/1200px-A_small_cup_of_coffee.JPG"
        categoria="Notícia"
        titulo="Titulo da noticia"
        link="https://google.com"
      /> 
      <Card 
        imagem="https://dagobah.com.br/wp-content/uploads/2017/06/0001-Palha%C3%A7o-758x569.jpg"
        categoria="Entretenimento"
        titulo="Existem programadores que não bebem café, mito ou verdade?"
        invertido
      />  */}
      <div className="grid grid-cols-3 px-[100px] gap-[50px]">

        <CardFlexivel>
          <CardImage imagem={"https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/1200px-A_small_cup_of_coffee.JPG"} />
          <CardTitulo titulo={"Titulo da noticia"} />
        </CardFlexivel>
        <CardFlexivel>
          <CardImage imagem={"https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/1200px-A_small_cup_of_coffee.JPG"} />
          <CardTitulo titulo={"Titulo da noticia"} />
          <CardCategoria categoria={"Noticia"} />
        </CardFlexivel>
        <CardFlexivel>
          <CardTitulo titulo={"Titulo da noticia"} />
          <div className="flex items-center gap-2">
            <CardCategoria categoria={"Noticia"} />
            <CardCategoria categoria={"Jogos"} />
            <CardCategoria categoria={"Culinaria"} />
          </div>
          <CardImage imagem={"https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/1200px-A_small_cup_of_coffee.JPG"} />
        </CardFlexivel>
      </div>
    </>
  );
}

export default App;