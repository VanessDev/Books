        //j'importe React et les hooks dont j'ai besoin
        import React, { useEffect, useState } from "react";
        // j'importe mon fichier css pour le style
        import "./App.css";

        //je creer ma fonction que j'appelle Books car j'ai choisi d'afficher les titres de chaque
        //livre. j'ai mis une limite dans l'URL pour en afficher deux pour ne pas surcharger la view
        function Books() {
          //je crée un etat books pour stocker la liste des livres
          const [books, setBooks] = useState([]);
          //je crée un etat loading pour checker si ça charge
          const [loading, setLoading] = useState(true);
          //je crée un etat d'errreur pour garder un message d'erreur s'il ne le trouve pas
          const [error, setError] = useState(null);

          useEffect(() => {
            //au montage du composant, je charge un effet une seule fois 
            //je définis une fonction asyncrone Load qui va récuperer les données 
            const load = async () => {
              //je me prépare à gerer les erreurs avec un try 
              try {
                //je fais un fetch avec l'API pour aller recuperer les deux livres 
                const res = await fetch(
                  "https://openlibrary.org/subjects/science.json?limit=20"
                );
                //Si la reponse n'est pas ok , je lève une erreur avec le code HTTP
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                //je transforme le code en JSON pour obtenir les données
                const data = await res.json();

                //je mets dans books le tableau works renvoyé par l'API ,
                //ou un tableau vide s'il n'existe pas 
                setBooks(data?.works ?? []);
              } catch (e) {

                //s'il y a une erreur, je sauvegarde le message dans error
                setError(e.message);
              } finally {
                //quoi qu'il arrive je dis que le chargement est fini 
                setLoading(false);
              }
            };
            //j'execute la fonction load : va chercher les livres sur le site
            //de l'API et les ajoute dans ma liste pour les afficher à l'ecran 
            load();
            //je précise que l'effet s'execute une seule fois 
          }, []); //tableau de dépendances vide

          //si ca charge encore, j'affiche Chargement
          if (loading) return <p>Chargement…</p>;
          //S'il y a une erreur, j'ffiche Erreur
          if (error) return <p>Erreur : {error}</p>;
         //sinon je renvoie à l'interface générale 
          return (

            //j'affiche le titre de ma page H1
            <div className="livres">
              <h1>Livres (science)</h1>

              <div className="heart"></div>
              {/* S'il y a aucun livre, je l'indique à l'utilisateur */}
              {books.length === 0 ? (
                <p>Aucun livre trouvé.</p>

              ) : (
                //Sinon je crée une liste non ordonnée pour afficher les titres les uns
                //sous les autres avec des petits points devant chaque ligne
                <ul>
                  {/* Pour chaque livre, je crée une liste avec une clé unique et j'affiche 
                  seulement le titre */}
                  {books.map((book) => (
                    //je ferme la liste
                    <li key={book.key}>{book.title}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        }
         //j'exporte le composant pour pouvoir j'utiliser ailleurs
        export default Books;
