export function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gray-800 text-white p-4 text-center">
            <p className="text-sm">© {currentYear} Loveleen Sharma. All rights reserved.</p>
            <div className="mt-2">
                <a href="#privacy" className="text-blue-400 hover:underline">Privacy Policy</a> | 
                <a href="#terms" className="text-blue-400 hover:underline ml-2">Terms of Service</a>
            </div>
        </footer>
    );
}