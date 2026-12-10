import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        
        try {
            FindCommon finder = new FindCommon();
            int[] data = finder.getData();

            System.out.println(Arrays.toString(data));
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
// 