// src/lib/exportUtils.ts

/**
 * Converts flashcards to a CSV format and triggers a browser download.
 * Anki natively imports this format perfectly.
 */
 export const exportToAnki = (cards: Array<{ front: string; back: string }>, deckName: string = "Insightify_Deck") => {
  if (!cards || cards.length === 0) {
    console.warn("No cards to export.");
    return;
  }

  // Format exactly how Anki likes it: "Front Text","Back Text"
  // We wrap in quotes and escape existing quotes to prevent CSV breakage.
  const csvContent = cards.map(card => {
    const front = card.front.replace(/"/g, '""'); 
    const back = card.back.replace(/"/g, '""');
    return `"${front}","${back}"`;
  }).join("\n");

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${deckName.replace(/\s+/g, '_')}.csv`);
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};