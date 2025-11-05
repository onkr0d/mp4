import Image from 'next/image';
import Link from 'next/link';

interface PageLayoutProps {
    title: string;
    subtitle: string;
    linkHref: string;
    linkText: string;
    bgColor?: string;
    children: React.ReactNode;
}

/**
 * Header w children
 */
export function PageLayout({
	title,
	subtitle,
	linkHref,
	linkText,
	bgColor = "from-blue-50 to-green-50",
	children
}: PageLayoutProps) {
	return (
		<div className={`min-h-screen bg-gradient-to-br ${bgColor}`}>
			<header className="bg-white shadow-sm border-b">
				<div className="max-w-6xl mx-auto px-4 py-6">
					<div className="flex justify-between items-center">
						<div className="flex items-center gap-3">
							<Image src="/bird.svg" alt="Bird" width={40} height={40} />
							<div>
								<h1 className="text-2xl font-bold text-gray-900">{title}</h1>
								<p className="text-sm text-gray-600">{subtitle}</p>
							</div>
						</div>
						<Link
							href={linkHref}
							className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
						>
							{linkText}
						</Link>
					</div>
				</div>
			</header>

			<main className="max-w-6xl mx-auto px-4 py-8">
				{children}
			</main>
		</div>
	);
}

