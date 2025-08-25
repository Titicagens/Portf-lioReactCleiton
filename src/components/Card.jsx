import "../style/card.css"

function Card(){
    return(
        <div className="card-container">
            <div className="img-box">
                <img src="./public/img/fotopessoal.png" alt="minhaFoto" />
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Aspernatur possimus dolore, 
                    numquam provident quidem dicta quibusdam, animi ullam,
                    magni fugiat earum reiciendis doloremque tempora. 
                    Molestiae molestias esse quam perferendis voluptas.</p>

            </div>
        </div>
    )
}

export default Card;