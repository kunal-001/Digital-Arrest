import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { GameProvider } from '@/context/GameContext';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Digital Arrest Awareness Simulator',
  description: 'Learn to identify and protect yourself from Digital Arrest scams through interactive role-play scenarios.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-950 text-white antialiased" suppressHydrationWarning>
        <Script id="bis-cleanup" strategy="beforeInteractive">
          {`
            (function() {
              var OBSERVE_ATTRS = ['bis_skin_checked', 'bis_register'];
              var STARTS_WITH = ['bis_', '__processed_'];
              function isBadAttr(name) {
                if (OBSERVE_ATTRS.indexOf(name) !== -1) return true;
                for (var i = 0; i < STARTS_WITH.length; i++) {
                  if (name.indexOf(STARTS_WITH[i]) === 0) return true;
                }
                return false;
              }
              function cleanElement(el) {
                if (!el || el.nodeType !== 1) return;
                var attrs = el.attributes;
                if (!attrs) return;
                for (var i = attrs.length - 1; i >= 0; i--) {
                  if (isBadAttr(attrs[i].name)) {
                    el.removeAttribute(attrs[i].name);
                  }
                }
              }
              var observer = new MutationObserver(function(mutations) {
                for (var i = 0; i < mutations.length; i++) {
                  if (mutations[i].type === 'attributes') {
                    cleanElement(mutations[i].target);
                  }
                  for (var j = 0; j < mutations[i].addedNodes.length; j++) {
                    var node = mutations[i].addedNodes[j];
                    cleanElement(node);
                    if (node.querySelectorAll) {
                      var children = node.querySelectorAll('*');
                      for (var k = 0; k < children.length; k++) cleanElement(children[k]);
                    }
                  }
                }
              });
              if (document.documentElement) {
                observer.observe(document.documentElement, {
                  attributes: true, childList: true, subtree: true
                });
                cleanElement(document.documentElement);
              }
            })();
          `}
        </Script>
        <GameProvider>
          <Header />
          <main className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
            {children}
          </main>
        </GameProvider>
      </body>
    </html>
  );
}
