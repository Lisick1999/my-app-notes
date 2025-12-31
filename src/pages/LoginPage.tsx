import { useForm } from '@mantine/form';
import { TextInput, PasswordInput, Button, Stack } from '@mantine/core';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
	const { login } = useAuth();
	const navigate = useNavigate();
	const form = useForm({
		initialValues: { username: '', password: '' },
	});

	const handleSubmit = (values: typeof form.values) => {
        const isSuccessfullyLoggedIn = login(values.username, values.password);

		if (isSuccessfullyLoggedIn) {
			navigate('/');
		} else {
			alert('Неверные данные пользователя');
		}
	};

	return (
		<Stack align="center" justify="center" style={{ height: '100vh' }}>
			<form onSubmit={form.onSubmit(handleSubmit)} style={{ width: 300 }}>
				<TextInput label="Имя пользователя" {...form.getInputProps('username')} />
				<PasswordInput
					label="Пароль"
					{...form.getInputProps('password')}
					mt="md"
				/>
				<Button type="submit" fullWidth mt="md">
					Войти
				</Button>
			</form>
		</Stack>
	);
}
