import { useEffect, useRef, useState } from 'react';
import { MdEmojiEmotions } from 'react-icons/md';
import { composerIconClass } from '~/components/chat-composer';
import { Button } from '~/components/ui/button';

const EMOJI_CATEGORIES = [
	{
		name: 'Smileys',
		emojis: ['😀', '😂', '🥹', '😊', '😍', '🥳', '😎', '🤔', '😅', '😭', '😡', '😴'],
	},
	{
		name: 'Gestures',
		emojis: ['👍', '👎', '👏', '🙌', '🙏', '🤝', '✌️', '🤞', '👌', '💪', '👋', '🫡'],
	},
	{
		name: 'Hearts',
		emojis: ['❤️', '💜', '🧡', '💛', '💚', '💙', '🖤', '🤍', '💕', '💖', '✨', '🔥'],
	},
	{
		name: 'Objects',
		emojis: ['🎉', '🎊', '🎁', '☕', '🍕', '🎵', '📸', '📝', '📌', '✅', '🚀', '💯'],
	},
];

interface EmojiPickerProps {
	onSelect: (emoji: string) => void;
	disabled?: boolean;
}

export const EmojiPicker = ({ onSelect, disabled }: EmojiPickerProps) => {
	const [open, setOpen] = useState(false);
	const [activeCategory, setActiveCategory] = useState(0);
	const containerRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		const handlePointerDown = (e: MouseEvent) => {
			if (!containerRef.current?.contains(e.target as Node)) {
				setOpen(false);
			}
		};
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				setOpen(false);
				triggerRef.current?.focus();
			}
		};
		document.addEventListener('mousedown', handlePointerDown);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('mousedown', handlePointerDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [open]);

	return (
		<div ref={containerRef} className='relative'>
			<Button
				ref={triggerRef}
				variant='ghost'
				size='icon'
				type='button'
				disabled={disabled}
				aria-label='Insert emoji'
				title='Insert emoji'
				aria-expanded={open}
				aria-haspopup='dialog'
				onClick={() => setOpen((prev) => !prev)}
				className={composerIconClass}
			>
				<MdEmojiEmotions />
			</Button>

			{open && (
				<div
					role='dialog'
					aria-label='Emoji picker'
					className='absolute bottom-12 left-0 z-30 w-64 rounded-2xl border border-gray-200 bg-white p-2.5 shadow-xl'
				>
					<div role='tablist' aria-label='Emoji categories' className='mb-2 flex gap-1 border-b border-gray-100 pb-1.5'>
						{EMOJI_CATEGORIES.map((category, idx) => (
							<button
								key={category.name}
								type='button'
								role='tab'
								aria-selected={activeCategory === idx}
								onClick={() => setActiveCategory(idx)}
								className={`flex-1 rounded-lg px-1.5 py-1 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
									activeCategory === idx
										? 'bg-purple-100 text-purple-800'
										: 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
								}`}
							>
								{category.name}
							</button>
						))}
					</div>

					<div className='grid grid-cols-6 gap-1'>
						{EMOJI_CATEGORIES[activeCategory].emojis.map((emoji) => (
							<button
								key={emoji}
								type='button'
								aria-label={`Insert ${emoji}`}
								onClick={() => onSelect(emoji)}
								className='flex h-9 w-9 items-center justify-center rounded-lg text-xl transition-colors hover:bg-purple-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500'
							>
								{emoji}
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
};