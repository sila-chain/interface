/**
 * All PeerId implementations must use this symbol as the name of a property
 * with a boolean `true` value
 */
export const peerIdSymbol = Symbol.for('@sila-chain/peer-id');
/**
 * Returns true if the passed argument is a PeerId implementation
 */
export function isPeerId(other) {
    return Boolean(other?.[peerIdSymbol]);
}
//# sourceMappingURL=peer-id.js.map