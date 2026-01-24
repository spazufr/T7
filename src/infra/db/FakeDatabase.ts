type Status = "pending" | "completed" | "failed";

class FakeDatabase {
  private pedidos = new Map<number, Status>();

  create(id: number) {
    this.pedidos.set(id, "pending");
  }

  updateStatus(id: number, status: Status) {
    this.pedidos.set(id, status);
  }

  getStatus(id: number) {
    return this.pedidos.get(id);
  }
}

export const fakeDb = new FakeDatabase();
