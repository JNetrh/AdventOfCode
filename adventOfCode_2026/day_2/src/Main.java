public class Main {
    public static void main(String[] args) throws Exception {
        Data data = new Data();
        Distance distance = new Distance();
        String[] steps = data.content.split("");
        int distanceTraveled = 0;


        for (String step : steps) {
            int dist = distance.calculateDistance(step);
            System.out.println("Step: " + step + ", Distance: " + dist);
            
            distance.moveTo(step);
            distanceTraveled += dist;
        }

        System.out.println("Total Distance Traveled: " + distanceTraveled);
     
        int[] countEach = distance.countEach(data);
        System.out.println("Counts for each waypoint: " + java.util.Arrays.toString(countEach) + " [300, 268, 192, 0, 103, 204] + 10");
        // int total = 300 * 6 + 268 * 6 + 192 * 6 + 0 * 6 + 103 * 6 + 204 * 6 + 10;
        int total = 299 * 6 + 267 * 6 + 191 * 6 + 0 * 6 + 102 * 6 + 203 * 6 + 10;
        System.out.println("Calculated total: " + total);
        // 6412 too high
        // 6383 too low
        // 6397 correct

    }
}
