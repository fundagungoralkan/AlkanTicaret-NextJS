"use client"; 

import Image from "next/image";
import { useEffect } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";

export default function ErrorPage({ error, reset }) {
	useEffect(() => {
		
		console.error(error);
	}, [error]);

	return (
		<Container className="my-4">
			<Row
				className="align-items-center text-center text-md-start"
				xs={1}
				md={2}
			>
				<Col>
					<Image
						src="/img/errors/error.png"
						alt="error"
						width={500}
						height={500}
						className="img-fluid"
					/>
				</Col>
				<Col>
					<h2>Something went wrong!</h2>
					<Button variant="outline-primary"
						onClick={
							
							() => reset()
						}
					>
						Try again
					</Button>
				</Col>
			</Row>
		</Container>
	);
}
