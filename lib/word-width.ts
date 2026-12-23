/**
 * How wide a word sets in the poster face, in ems.
 *
 * Roboto Serif at width 50, weight 800, measured a letter at a time in a
 * browser. The posters size a word to the window with it, so "Lenses" and
 * "Accessories" both run edge to edge and neither is cut off.
 */
const ADVANCE: Record<string, number> = {"0":560,"1":560,"2":560,"3":560,"4":560,"5":560,"6":560,"7":560,"8":560,"9":560," ":212,"!":330,"\"":406,"#":571,"$":560,"%":700,"&":689,"'":217,"(":353,")":360,"*":486,"+":560,",":323,"-":424,".":314,"/":363,":":313,";":331,"<":560,"=":560,">":560,"?":531,"@":819,"A":650,"B":640,"C":604,"D":674,"E":564,"F":548,"G":653,"H":695,"I":351,"J":545,"K":698,"L":554,"M":828,"N":663,"O":671,"P":613,"Q":671,"R":660,"S":553,"T":636,"U":638,"V":636,"W":902,"X":628,"Y":615,"Z":564,"[":314,"\\":450,"]":314,"^":454,"_":428,"`":0,"a":544,"b":595,"c":509,"d":594,"e":532,"f":366,"g":593,"h":609,"i":308,"j":352,"k":614,"l":304,"m":886,"n":609,"o":573,"p":603,"q":588,"r":439,"s":489,"t":404,"u":605,"v":568,"w":820,"x":566,"y":577,"z":491,"{":352,"|":284,"}":352,"~":465};

export function wordWidth(word: string): number {
  let w = 0;
  for (const c of word) w += (ADVANCE[c] ?? 520) / 1000 - 0.025;
  return Math.round(w * 1000) / 1000;
}
