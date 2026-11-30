import { ArrowUpRight } from "lucide-react";
import {
	type CSSProperties,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { REPO_QUICK_START_URL } from "../data";

export function Wrap({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"mx-auto w-full max-w-6xl px-4 md:px-6 lg:px-8",
				className,
			)}
		>
			{children}
		</div>
	);
}

function useInView<T extends Element>() {
	const ref = useRef<T>(null);
	const [seen, setSeen] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					setSeen(true);
					io.disconnect();
				}
			},
			{ threshold: 0.12 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return [ref, seen] as const;
}

export function Reveal({
	children,
	delay = 0,
	className,
}: {
	children: ReactNode;
	delay?: number;
	className?: string;
}) {
	const [ref, seen] = useInView<HTMLDivElement>();
	return (
		<div
			ref={ref}
			className={cn("landing-reveal", className)}
			style={{ "--d": `${delay}ms` } as CSSProperties}
			{...(seen ? { "data-in": "" } : {})}
		>
			{children}
		</div>
	);
}

export function useReducedMotion() {
	const [reduced, setReduced] = useState(false);
	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
		const on = () => setReduced(mq.matches);
		mq.addEventListener("change", on);
		return () => mq.removeEventListener("change", on);
	}, []);
	return reduced;
}

export function SelfHostButton() {
	return (
		<Button asChild size="lg">
			<a href={REPO_QUICK_START_URL} target="_blank" rel="noreferrer">
				Self-host AniSeek <ArrowUpRight className="ml-1 size-4" />
				<span className="sr-only">(opens in a new tab)</span>
			</a>
		</Button>
	);
}
