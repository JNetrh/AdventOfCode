public class Unique {
    private String id;
    private int count;

    public Unique(String id, int count) {
        this.id = id;
        this.count = count;
    }
    public String getId() {
        return this.id;
    }

    public int getCount() {
        return this.count;
    }

    @Override
    public String toString() {
        return id + "(" + count + ")";
    }
}
