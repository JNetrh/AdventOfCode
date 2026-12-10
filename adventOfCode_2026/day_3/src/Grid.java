public class Grid {
    private String[][] cells;

    public Grid(int rows, int cols) {
        cells = new String[rows][cols];
    }

    public void setCell(int row, int col, String value) {
        cells[row][col] = value;
    }

    public String getCell(int row, int col) {
        return cells[row][col];
    }


    public int getSquareCountForNiceSquares(int row, int col) {
        String character = cells[row][col];
        int squareCount = 0;

        if (character == ".") {
            return 0;
        }

        for (int size = 1; row + size < cells.length && col + size < cells[0].length; size++) {
            if (isSquareForNiceSquares(row, col, size)) {
                squareCount++;
            }
        }

        return squareCount;
    }


    private boolean isSquareForNiceSquares(int row, int col, int size)  {
        // System.out.println("Checking square at row: " + row + ", col: " + col + ", size: " + size);
        String topLeft = cells[row][col];
        String topRight = cells[row][col + size];
        String bottomRight = cells[row + size][col + size];
        String bottomLeft = cells[row + size][col];

        // System.out.println("Checking square at row: " + topLeft + topRight + bottomRight + bottomLeft);
        return topLeft.equals("#") && topRight.equals("#") && bottomRight.equals("#") && bottomLeft.equals("#");
    }


    public int getSquareCount(int row, int col) {
        if (!cells[row][col].equals("#")) {
            return 0;
        }

        int count = 0;
        for (int dr = 0; dr < cells.length; dr++) {
            for (int dc = 1; dc < cells[0].length; dc++) {
                if (isSquare(row, col, dr, dc)) {
                    count++;
                }
            }
        }
        return count;
    }

    // Checks if (row,col) is the canonical corner of a square with first-side vector (dr,dc).
    // With dr>=0 and dc>0, (row,col) is always the topmost-then-leftmost corner,
    // so each rotated square is counted exactly once across the full grid scan.
    private boolean isSquare(int row, int col, int dr, int dc) {
        int r2 = row + dr,       c2 = col + dc;
        int r3 = row + dr + dc,  c3 = col + dc - dr;
        int r4 = row + dc,       c4 = col - dr;

        if (r2 < 0 || r2 >= cells.length    || c2 < 0 || c2 >= cells[0].length) return false;
        if (r3 < 0 || r3 >= cells.length    || c3 < 0 || c3 >= cells[0].length) return false;
        if (r4 < 0 || r4 >= cells.length    || c4 < 0 || c4 >= cells[0].length) return false;

        return cells[r2][c2].equals("#") && cells[r3][c3].equals("#") && cells[r4][c4].equals("#");
    }
}
