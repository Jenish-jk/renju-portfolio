export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-white/70 py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm">
                    &copy; {currentYear} Renju R. All rights reserved.
                </p>
                <p className="text-sm">
                    Designed for Excellence in Civil Engineering
                </p>
            </div>
        </footer>
    );
}
