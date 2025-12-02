export async function getProductById(id: string) {
  return { id, name: `Product ${id}` };
}
