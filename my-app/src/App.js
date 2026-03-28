import "./App.css";
import student from "./student.json";

const name = "Serhii";
const imgUrl = "https://placehold.co/400x400";
const imgAlt = "Placeholder Image";

const favoriteWebsite = {
  website_name: "Youtube",
  website_url: "https://youtube.com",
};

const colors = ["Red", "Green", "Blue"];

const firstNum = 5;
const secondNum = 8;

function App() {
  return (
    <div className="App">
      <p>Ласкаво просимо до нашого сайту!</p>
      <h1>{name}</h1>
      <img className="AppIMG" src={imgUrl} alt={imgAlt} />

      <span className="favourite-website">
        Назва сайту: {favoriteWebsite.website_name}{" "}
        <a target="_blank" rel="noreferrer" href={favoriteWebsite.website_url}>
          Сторінка: {favoriteWebsite.website_url}
        </a>
      </span>

      <p>
        {firstNum} + {secondNum} = {firstNum + secondNum}
      </p>

      <ul>
        Colors:
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
      <ul>
        {student.map(({ id, name, age, isStudent }) => {
          return (
            <li key={id}>
              <h2>Ім'я: {name}</h2>
              <p>ID: {id}</p>
              <p>Вік: {age}</p>
              <p>Студент: {isStudent ? "Активний" : "Не активний"}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
