import { useEffect, useRef, useState } from 'react';
import { Button, Group, Modal, Stack, TextInput, Title, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useNotes } from '../context/NotesContext';
import SimpleMDE from 'react-simplemde-editor';
import 'easymde/dist/easymde.min.css';
import ReactMarkdown from 'react-markdown';
import rehypePrismPlus from 'rehype-prism-plus';
import remarkGfm from 'remark-gfm';
import 'prism-themes/themes/prism-one-dark.css';

export default function Workspace() {
	const { currentNote, draftNote, updateDraft, saveDraft, deleteNote } = useNotes();

	const [isEditing, setIsEditing] = useState(false);
	const [opened, { open, close }] = useDisclosure(false);
	const [localContent, setLocalContent] = useState('');

	const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	useEffect(() => {
		return () => {
			if (saveTimeoutRef.current) {
				clearTimeout(saveTimeoutRef.current);
			}
		};
	}, []);

	if (!currentNote || !draftNote) {
		return (
			<Stack align="center" justify="center" h="100vh" c="dimmed">
				<Title order={3}>Выберите заметку или создайте новую</Title>
			</Stack>
		);
	}

	const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		updateDraft({ title: e.target.value });
	};

	const handleContentChange = (value: string) => {
		setLocalContent(value);

		if (saveTimeoutRef.current) {
			clearTimeout(saveTimeoutRef.current);
		}
		saveTimeoutRef.current = setTimeout(async () => {
			updateDraft({ content: value });
		}, 500);
	};

	const handleDone = async () => {
		if (saveTimeoutRef.current) {
			clearTimeout(saveTimeoutRef.current);
		}
		await saveDraft();
		setIsEditing(false);
		setLocalContent('');
	};

	const handleDelete = () => {
		deleteNote(currentNote.id!);
		close();
	};

	return (
		<Stack h="100vh" p="lg" gap="lg">
			<Group justify="space-between" align="center">
				{isEditing ? (
					<TextInput
						value={draftNote.title || ''}
						onChange={handleTitleChange}
						placeholder="Название заметки"
						variant="unstyled"
						size="xl"
						styles={{ input: { fontSize: '2rem', fontWeight: 600 } }}
						style={{ flex: 1 }}
						autoFocus
					/>
				) : (
					<Title order={1}>{currentNote.title || 'Без заголовка'}</Title>
				)}

				<Group>
					{isEditing ? (
						<Button onClick={handleDone}>Готово</Button>
					) : (
						<Button
							onClick={() => {
								setIsEditing(true);
								setLocalContent(currentNote?.content);
							}}
						>
							Редактировать
						</Button>
					)}
					<Button color="red" variant="subtle" onClick={open}>
						Удалить
					</Button>
				</Group>
			</Group>

			{isEditing ? (
				<SimpleMDE
					key={draftNote.id!}
					value={localContent}
					onChange={handleContentChange}
					options={{
						spellChecker: false,
						autofocus: true,
						placeholder: 'Начните писать в Markdown...',
						toolbar: [
							'bold',
							'italic',
							'heading',
							'|',
							'quote',
							'unordered-list',
							'ordered-list',
							'|',
							'link',
							'image',
							'code',
							'table',
							'|',
							'preview',
							'side-by-side',
							'fullscreen',
						],
					}}
				/>
			) : (
				<Stack gap="lg" style={{ overflowY: 'auto', flex: 1 }}>
					<ReactMarkdown
						remarkPlugins={[remarkGfm]}
						rehypePlugins={[[rehypePrismPlus, { ignoreMissing: true }]]}
						components={{
							code({ className, children, ...props }) {
								const isBlock = className?.startsWith('language-');
								return isBlock ? (
									<pre
										style={{
											borderRadius: '8px',
											overflowX: 'auto',
											margin: '1em 0',
										}}
									>
										<code className={className} {...props}>
											{children}
										</code>
									</pre>
								) : (
									<code
										style={{
											background:
												'var(--mantine-color-gray-filled)',
											padding: '0.2em 0.4em',
											borderRadius: '4px',
										}}
									>
										{children}
									</code>
								);
							},
						}}
					>
						{currentNote.content || ''}
					</ReactMarkdown>
				</Stack>
			)}

			<Modal
				opened={opened}
				onClose={close}
				title="Подтверждение удаления"
				centered
			>
				<Text>
					Вы уверены, что хотите удалить заметку «
					{currentNote.title || 'Без заголовка'}»?
				</Text>
				<Group justify="flex-end" mt="lg">
					<Button variant="default" onClick={close}>
						Отмена
					</Button>
					<Button color="red" onClick={handleDelete}>
						Удалить
					</Button>
				</Group>
			</Modal>
		</Stack>
	);
}
