import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="home-layout">
      <div className="hero">
        <p className="eyebrow">Юридические услуги и договорная работа</p>
        <h1>Юридическая компания «Агенство 21 век»</h1>
        <p className="hero__text">
          Простая внутренняя система для учета договоров, контроля сроков,
          просмотра статусов и организации юридических документов компании.
        </p>
        <Link to="/contracts" className="button">
          Перейти к договорам
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
