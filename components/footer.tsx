import Link from 'next/link'

const links = [
    {
        title: 'Why Us',
        href: '#the-why',
    },
    {
        title: 'How To Start',
        href: '#how-to-start',
    },
    {
        title: 'FAQs',
        href: '#faqs',
    },
]

export default function FooterSection() {
    return (
      <footer className="border-b bg-[#153931] py-12 dark:bg-[#153931]">
        <div className="mx-auto max-w-[100rem] px-8 md:px-12 lg:px-20">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-6">
            <span className="text-[#DBF3E2] order-last block text-center text-sm md:order-first">
              © {new Date().getFullYear()} ASTrade, All rights reserved
            </span>
            <div className="order-first flex flex-wrap justify-center gap-6 text-sm md:order-last">
              {links.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-[#DBF3E2] hover:text-primary block duration-150"
                >
                  <span>{link.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
}
