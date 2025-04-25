import React, { useState } from 'react';
import { Button, Container, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import "./css/style.css";
const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const isLoggedIn = await onLogin(username, password);
        if (!isLoggedIn) {
            alert('Неверный логин или пароль');
        }
    };

    return (
       <Container className='flex login'>
         <Form className='login_form' onSubmit={handleSubmit}>
            <Form.Group className='mb-3'>
                <Form.Label> Логин: </Form.Label>
                <Form.Control type="text" value={username} onChange={(e) => setUsername(e.target.value)}/>
            </Form.Group>

            <Form.Group className='mb-3'>
                <Form.Label> Пароль: </Form.Label>
                <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            </Form.Group>


            <Button className='button' type="submit">Войти</Button>
        </Form>
       </Container>
    );
};

export default Login;
