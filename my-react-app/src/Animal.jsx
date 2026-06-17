function Hello()
{
    return(
        <p style={{textAlign:"left"}}>Hello</p>
    );
}
import App from "./App.jsx"
function Galaxy(props)
{
    return (
        <div style={{textAlign:"left"}}>
        
    <h4> Name:{props.name}</h4>
    <h4> Process:{props.process}</h4>
    </div>
    );
}

function Star()
{ 
    return(
        <Galaxy name="Sun"
        process="Nuclear Fision and Fusion" ></Galaxy>
    );
}
function Summary(props)
{

return(
   <p style={{textAlign:"justify"}}>
    Detail-oriented <b>{props.job} </b> with academic and project experience in <b>{props.company}</b>. Combines a strong eye for visual design and responsive UI development with a firm understanding of object-oriented backend logic. Eager to leverage technical skills to build engaging, efficient,<b> {props.skill1},{props.skill2},{props.skill3}</b>and scalable web applications in a collaborative environment.
    Innovative and detail-oriented Animator with a strong background in bringing characters and environments to life through high-quality 2D/3D animation. Adept at managing the entire animation pipeline—from initial storyboarding and asset creation to final rendering. Proven ability to collaborate closely with directors, game developers, and design teams to deliver visually stunning and emotionally engaging stories on time and within budget.
</p>
);
}
function Animator(){
    return(
        <Summary
            job="Animator"
            company="Garona"
            skill1="unreal engine"
             skill2="Blender"
              skill3="graphics design">
        </Summary>
    );
}
  
function animal(){
    return(
    <>
    <div>
        <h1 style={{backgroundColor:"yellow"}}> ANIMALS</h1>
        <img src="https://www.eurokidsindia.com/blog/wp-content/uploads/2023/10/wild-animals-870x425.jpg" ></img>
    
    <p>
    <b> Animals are multicellular, eukaryotic organisms belonging to the biological kingdom Animalia (/ˌænɪˈmeɪliə/[4]). With few exceptions, animals consume organic material, breathe oxygen, have myocytes and are able to move, can reproduce sexually, and grow from a hollow sphere of cells, the blastula, during embryonic development. Animals form a clade, meaning that they arose from a single common ancestor. Over 1.5 million living animal species have been described, of which around 1.05 million are insects, over 85,000 are molluscs, and around 65,000 are vertebrates. It has been estimated there are as many as 7.77 million animal species on Earth. Animal body lengths range from 8.5 μm (0.00033 in) to 33.6 m (110 ft). They have complex ecologies and interactions with each other and their environments, forming intricate food webs. The scientific study of animals is known as zoology, and the study of animal behaviour is known as ethology.

The animal kingdom is divided into five major clades, namely Porifera, Ctenophora, Placozoa, Cnidaria and Bilateria. Most living animal species belong to the clade Bilateria, a highly proliferative clade whose members have a bilaterally symmetric and significantly cephalised body plan, and the vast majority of bilaterians belong to two large clades: the protostomes, which include organisms such as arthropods, molluscs, flatworms, annelids and nematodes; and the deuterostomes, which include echinoderms, hemichordates and chordates, the last of which contains the vertebrates. The much smaller basal phylum Xenacoelomorpha have an uncertain position within Bilateria.

Animals first appeared in the fossil record in the late Cryogenian period and diversified in the subsequent Ediacaran period in what is known as the Avalon explosion. Nearly all modern animal phyla first appeared in the fossil record as marine species during the Cambrian explosion, which began around 539 million years ago (Mya), and most classes during the Ordovician radiation 485.4 Mya. Common to all living animals, 6,331 groups of genes have been identified that may have arisen from a single common ancestor that lived about 650 Mya during the Cryogenian period.

Historically, Aristotle divided animals into those with blood and those without. Carl Linnaeus created the first hierarchical biological classification for animals in 1758 with his Systema Naturae, which Jean-Baptiste Lamarck expanded into 14 phyla by 1809. In 1874, Ernst Haeckel divided the animal kingdom into the multicellular Metazoa (now synonymous with Animalia) and the Protozoa, single-celled organisms no longer considered animals. In modern times, the biological classification of animals relies on advanced techniques, such as molecular phylogenetics, which are effective at demonstrating the evolutionary relationships between taxa.
   </b>  </p>
    

    </div>
    <Hello> </Hello>
    <Star></Star>
    <App></App>
    <Animator></Animator>

    </>

    );

}
export default animal;
