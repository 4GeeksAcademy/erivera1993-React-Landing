import React from "react";

//create your first component
const Home = () => {
	return (
		<>
			<nav className="navbar navbar-expand-lg navbar-light bg-dark">
				<div className="container-fluid">
					<a className="navbar-brand link-light" href="#">Start Bootstrap</a>
					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
						<span className="navbar-toggler-icon"></span>
					</button>
					<div className="collapse navbar-collapse" id="navbarNavDropdown">
						<ul className="navbar-nav ms-auto">
							<li className="nav-item">
								<a className="nav-link active link-light" aria-current="page" href="#">Home</a>
							</li>
							<li className="nav-item">
								<a className="nav-link link-light" href="#">About</a>
							</li>
							<li className="nav-item">
								<a className="nav-link link-light" href="#">Services</a>
							</li>
							<li className="nav-item">
								<a className="nav-link link-light" href="#">Contact</a>
							</li>
						</ul>
					</div>
				</div>
			</nav>
			<main className="d-flex flex-column">
				<div className="py-2 px-4 my-2 bg-light container rounded">
					<h1>A Warm Welcome</h1>
					<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis in necessitatibus ex dicta. Nesciunt dolores recusandae nihil omnis porro assumenda amet aspernatur suscipit cumque possimus, esse fuga nobis voluptate sit.</p>
					<a href="#" className="btn btn-primary">Call to action!</a>
				</div>
				<div className="d-flex gap-3 justify-content-center container my-3">
					<div className="card" style={{ width: "18rem" }}>
						<img src="https://placehold.co/500x325" className="card-img-top" alt="..." />
						<div className="card-body">
							<h5 className="card-title">Card title</h5>
							<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's
								content.</p>
							<a href="#" className="btn btn-primary">Go somewhere</a>
						</div>
					</div>

					<div className="card" style={{ width: "18rem" }}>
						<img src="https://placehold.co/500x325" className="card-img-top" alt="..." />
						<div className="card-body">
							<h5 className="card-title">Card title</h5>
							<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's
								content.</p>
							<a href="#" className="btn btn-primary">Go somewhere</a>
						</div>
					</div>

					<div className="card" style={{ width: "18rem" }}>
						<img src="https://placehold.co/500x325" className="card-img-top" alt="..." />
						<div className="card-body">
							<h5 className="card-title">Card title</h5>
							<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's
								content.</p>
							<a href="#" className="btn btn-primary">Go somewhere</a>
						</div>
					</div>

					<div className="card" style={{ width: "18rem" }}>
						<img src="https://placehold.co/500x325" className="card-img-top" alt="..." />
						<div className="card-body">
							<h5 className="card-title">Card title</h5>
							<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's
								content.</p>
							<a href="#" className="btn btn-primary">Go somewhere</a>
						</div>
					</div>
				</div>
			</main>
			<footer className="py-3 bg-black text-light text-center">
				<p>Copyright @ your website 2019</p>
			</footer>
		</>

	);
};

export default Home;
