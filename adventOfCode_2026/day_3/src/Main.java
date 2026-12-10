public class Main {
    public static void main(String[] args) throws Exception {
        Data data = new Data();
        int rows = data.content.split("\n").length;
        int cols = data.content.split("\n")[0].split("").length;

        int allCellSquareCount = 0;

        System.out.println("Rows: " + rows + ", Cols: " + cols);

        Grid grid = new Grid(rows, cols);

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                grid.setCell(i, j, data.content.split("\n")[i].split("")[j]);
            }
        }

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                int cellSquareCount = grid.getSquareCount(i, j);
                allCellSquareCount += cellSquareCount;
            }
        }

        System.out.println("All Cell Square Count: " + allCellSquareCount);
    }
}
