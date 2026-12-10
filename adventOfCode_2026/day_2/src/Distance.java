public class Distance {
    String currentPosition = "r";

// royoyryrrboorybovvyyrvvov
// oyrbv
// rvbyo
// 1 1 4 4 1 = 10

    String[] waypoints = new String[]{"r","o","y","g","b","v","r","o","y","g","b","v"};
    String[] waypointsShort = new String[]{"r","o","y","g","b","v"};


    

    private int getEndIndex(String end) {
        for (int i = 0; i < waypoints.length; i++) {
            if (waypoints[i].equals(end)) {
                return i;
            }
        }

        System.out.println(currentPosition + " End index for " + end + " is not found");
        return -1;
    }

    public int calculateDistance(String end) {
       
        if (end.equals(this.currentPosition)) {
            return 6;
        }

        int i;
        for (i = this.getEndIndex(currentPosition); i < waypoints.length; i++) {
            System.out.println(this.getEndIndex(currentPosition) + " Checking position: " + currentPosition + " against " + end);
            if (waypoints[i].equals(end)) {
                System.out.println(currentPosition + " reached " + end);
                break;
            }
        }


        return i - this.getEndIndex(currentPosition);
    }


    public void moveTo(String newPosition) {
        this.currentPosition = newPosition;
    }
    
    public int[] countEach(Data data) {
        int[] counts = new int[]{0,0,0,0,0,0};

        for (int j = 0; j < waypointsShort.length; j++) {
            String waypoint = waypointsShort[j];
            for (String split : data.content.split("")) {
                if (split.equals(waypoint)) {
                    counts[j]++;
                }
            };
        }

        int[] reArranged= new int[]{268,192,300,103,204};

        for (int j = 0; j < reArranged.length; j++) {
            for (int k = 0; k < reArranged[j]; k++) {
                System.out.print(new String[]{"o","y","r","b","v","g"}[j]);
            }
            System.out.println();
        }

        // {268,192,300,103,204}

        return counts;
    }

}
